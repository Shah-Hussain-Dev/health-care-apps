export interface UserTimeLineType {
    date:      Date;
    time:      string;
    incidents: Incidents;
}

export interface Incidents {
    incident_id:   number;
    incident_from: string;
    title:         string;
    icon_url:      string;
    deeplink:      string;
    tag:           string;
}
