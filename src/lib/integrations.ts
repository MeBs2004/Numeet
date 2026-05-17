export type IntegrationId = 'google' | 'zoom' | 'google-meet' | 'teams'

export const INTEGRATION_IDS: IntegrationId[] = ['google', 'zoom', 'google-meet', 'teams']

export const INTEGRATION_CONFIG: Record<
  IntegrationId,
  {
    name: string
    description: string
    icon: 'Calendar' | 'Video' | 'Users'
    connectUrl: string
    manageUrl: string
    helpUrl: string
  }
> = {
  google: {
    name: 'Google Calendar',
    description: 'Sync events and availability with Google Calendar',
    icon: 'Calendar',
    connectUrl: 'https://accounts.google.com/ServiceLogin?service=cl&continue=https://calendar.google.com/calendar/u/0/r',
    manageUrl: 'https://calendar.google.com/calendar/u/0/r',
    helpUrl: 'https://support.google.com/calendar',
  },
  zoom: {
    name: 'Zoom',
    description: 'Auto-create Zoom meetings for every booking',
    icon: 'Video',
    connectUrl: 'https://zoom.us/signin',
    manageUrl: 'https://zoom.us/meeting',
    helpUrl: 'https://support.zoom.us',
  },
  'google-meet': {
    name: 'Google Meet',
    description: 'Generate Google Meet links for confirmed bookings',
    icon: 'Video',
    connectUrl: 'https://accounts.google.com/ServiceLogin?continue=https://meet.google.com/new',
    manageUrl: 'https://meet.google.com/new',
    helpUrl: 'https://support.google.com/meet',
  },
  teams: {
    name: 'Microsoft Teams',
    description: 'Teams video calls and calendar sync',
    icon: 'Users',
    connectUrl: 'https://teams.microsoft.com/_#/calendarv2',
    manageUrl: 'https://teams.microsoft.com/_#/calendarv2',
    helpUrl: 'https://support.microsoft.com/teams',
  },
}

export function openIntegrationUrl(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}
