export type MeetingCreationResult = {
  created: boolean;
  platform: string;
  meetingLink: string | null;
  status: "CONFIRMED" | "LINK_PENDING";
  note: string;
};

export async function createConfiguredMeeting(params: {
  platform: string;
  title: string;
  description: string;
  date: string;
  time: string;
  timeZone: string;
  attendeeEmail: string;
}): Promise<MeetingCreationResult> {
  const { platform, title, description, date, time, timeZone, attendeeEmail } =
    params;

  if (platform === "GOOGLE_MEET") {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

    if (!clientId || !clientSecret || !refreshToken) {
      return {
        created: false,
        platform: "GOOGLE_MEET",
        meetingLink: null,
        status: "LINK_PENDING",
        note: "Google Meet API credentials are not configured yet. Consultation is recorded and the VisionX team will dispatch a verified Google Meet invitation link.",
      };
    }

    try {
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          refresh_token: refreshToken,
          grant_type: "refresh_token",
        }),
      });
      if (!tokenRes.ok) {
        throw new Error("Failed to refresh Google OAuth token");
      }
      const tokenData = (await tokenRes.json()) as { access_token?: string };
      if (!tokenData.access_token) {
        throw new Error("No Google access token returned");
      }

      const startIso = `${date}T${time.length === 5 ? `${time}:00` : time}`;
      const startDate = new Date(startIso);
      const endDate = new Date(startDate.getTime() + 45 * 60 * 1000);

      const calRes = await fetch(
        "https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            summary: title,
            description,
            start: {
              dateTime: isNaN(startDate.getTime())
                ? new Date().toISOString()
                : startDate.toISOString(),
              timeZone,
            },
            end: {
              dateTime: isNaN(endDate.getTime())
                ? new Date(Date.now() + 45 * 60 * 1000).toISOString()
                : endDate.toISOString(),
              timeZone,
            },
            attendees: [{ email: attendeeEmail }],
            conferenceData: {
              createRequest: {
                requestId: `vx-${Date.now()}`,
                conferenceSolutionKey: { type: "hangoutsMeet" },
              },
            },
          }),
        }
      );

      if (!calRes.ok) {
        throw new Error(`Google Calendar API returned ${calRes.status}`);
      }
      const eventData = (await calRes.json()) as {
        hangoutLink?: string;
        conferenceData?: { entryPoints?: Array<{ uri?: string }> };
      };
      const link =
        eventData.hangoutLink ||
        eventData.conferenceData?.entryPoints?.[0]?.uri ||
        null;

      if (!link) {
        return {
          created: false,
          platform: "GOOGLE_MEET",
          meetingLink: null,
          status: "LINK_PENDING",
          note: "Calendar event created without instant conference link; team will confirm link.",
        };
      }

      return {
        created: true,
        platform: "GOOGLE_MEET",
        meetingLink: link,
        status: "CONFIRMED",
        note: "Live Google Meet conference link provisioned via Google Calendar API.",
      };
    } catch (err) {
      console.error("Google Meet integration error:", err);
      return {
        created: false,
        platform: "GOOGLE_MEET",
        meetingLink: null,
        status: "LINK_PENDING",
        note: "Google Meet API call failed; request saved and team will send meeting link manually.",
      };
    }
  }

  if (platform === "ZOOM") {
    const accountId = process.env.ZOOM_ACCOUNT_ID;
    const clientId = process.env.ZOOM_CLIENT_ID;
    const clientSecret = process.env.ZOOM_CLIENT_SECRET;

    if (!accountId || !clientId || !clientSecret) {
      return {
        created: false,
        platform: "ZOOM",
        meetingLink: null,
        status: "LINK_PENDING",
        note: "Zoom Server-to-Server OAuth credentials are not configured yet. Consultation is recorded and the VisionX team will dispatch a verified Zoom link.",
      };
    }

    try {
      const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString(
        "base64"
      );
      const tokenRes = await fetch(
        `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${encodeURIComponent(
          accountId
        )}`,
        {
          method: "POST",
          headers: { Authorization: `Basic ${basicAuth}` },
        }
      );
      if (!tokenRes.ok) {
        throw new Error("Failed to obtain Zoom access token");
      }
      const tokenData = (await tokenRes.json()) as { access_token?: string };
      if (!tokenData.access_token) {
        throw new Error("Missing Zoom access token");
      }

      const meetingRes = await fetch(
        "https://api.zoom.us/v2/users/me/meetings",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic: title,
            type: 2,
            start_time: `${date}T${time.length === 5 ? `${time}:00` : time}`,
            duration: 45,
            timezone: timeZone,
            agenda: description,
          }),
        }
      );

      if (!meetingRes.ok) {
        throw new Error(`Zoom API returned ${meetingRes.status}`);
      }
      const meetingData = (await meetingRes.json()) as { join_url?: string };
      if (!meetingData.join_url) {
        throw new Error("Zoom response missing join_url");
      }

      return {
        created: true,
        platform: "ZOOM",
        meetingLink: meetingData.join_url,
        status: "CONFIRMED",
        note: "Live Zoom meeting provisioned via Zoom API.",
      };
    } catch (err) {
      console.error("Zoom integration error:", err);
      return {
        created: false,
        platform: "ZOOM",
        meetingLink: null,
        status: "LINK_PENDING",
        note: "Zoom API call failed; request saved and team will send Zoom link manually.",
      };
    }
  }

  return {
    created: false,
    platform,
    meetingLink: null,
    status: "LINK_PENDING",
    note: "Consultation recorded; VisionX team will confirm your session details.",
  };
}
