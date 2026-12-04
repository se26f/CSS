export type RequirementGroup = 'core' | 'quality' | 'alarm'

export interface Requirement {
  id: string
  title: string
  group: RequirementGroup
  priority?: 'MUST' | 'SHOULD'
  actor: string
  description: string
}

export const requirements: Requirement[] = [
  {
    id: 'REQ-CSS-001', title: 'Report Facility Damage', group: 'core', priority: 'MUST',
    actor: 'Owners, customers and tenants',
    description: 'A resident or authorised user reports damage to a community facility by submitting a description and relevant location details. The System records the report and makes it available to responsible property or maintenance staff for follow-up.',
  },
  {
    id: 'REQ-CSS-002', title: 'Check Monitoring Footage', group: 'core', priority: 'MUST',
    actor: 'Authorised property and security staff',
    description: 'Authorised staff can search for and view CCTV footage for permitted cameras and time periods. Access is restricted according to role and the approved footage policy.',
  },
  {
    id: 'REQ-CSS-003', title: 'Conduct Community Security Patrols', group: 'core', priority: 'MUST',
    actor: 'Patrol team',
    description: 'The System supports patrol check-ins by scanning QR codes at designated checkpoints. Each check-in records the checkpoint and time so that patrol completion can be reviewed.',
  },
  {
    id: 'REQ-CSS-004', title: 'Communicate with Residents', group: 'core', priority: 'SHOULD',
    actor: 'Property staff and residents',
    description: 'The System provides a channel for estate-related communication between property management and residents, supporting timely communication about reported issues and community matters.',
  },
  {
    id: 'REQ-CSS-005', title: 'Record Inspection Logs', group: 'core', priority: 'MUST',
    actor: 'Patrol, property and security staff',
    description: 'Staff can create and maintain inspection records containing the inspection or checkpoint, observations and time of inspection, so that activities can be reviewed.',
  },
  {
    id: 'REQ-CSS-006', title: 'Check and Handle Repair Orders', group: 'core', priority: 'MUST',
    actor: 'Maintenance and property staff',
    description: 'Responsible staff can view repair orders, review reported issues, update handling progress and record completion or follow-up information.',
  },
  {
    id: 'REQ-CSS-007', title: 'Monitor Vehicles and Recognise Licence Plates', group: 'core', priority: 'MUST',
    actor: 'Security and authorised property staff',
    description: 'LPR cameras and associated software capture and recognise vehicle licence plates at designated vehicle access areas and make recognition information available for authorised monitoring.',
  },
  {
    id: 'REQ-CSS-008', title: 'Manage Surveillance Footage', group: 'core', priority: 'MUST',
    actor: 'Authorised system administrator',
    description: 'The System stores and manages CCTV footage through NVR storage facilities and supports retrieval according to the estate’s approved retention, access and deletion policy.',
  },
  {
    id: 'REQ-CSS-009', title: 'Manage User Access', group: 'core', priority: 'MUST',
    actor: 'System administrator',
    description: 'An administrator can manage user accounts and role-based permissions so that only authorised users can access the functions and data assigned to them.',
  },
  {
    id: 'REQ-CSS-010', title: 'Audit System Activities', group: 'core', priority: 'MUST',
    actor: 'System administrator and authorised management',
    description: 'The System records significant access and management activities, including footage access and changes to records or permissions, to support accountability and review.',
  },
  {
    id: 'REQ-CSS-011', title: 'Authentication', group: 'quality', actor: 'All protected system users',
    description: 'The System shall authenticate users before granting access to protected functions. Users shall be able to log out. Session timeout and re-authentication behaviour shall be configured by the administrator.',
  },
  {
    id: 'REQ-CSS-012', title: 'Authorisation', group: 'quality', actor: 'Residents, staff and administrators',
    description: 'The System shall enforce role-based access control. Residents, patrol staff, property staff, security staff, maintenance staff and administrators shall only access functions and information permitted for their roles.',
  },
  {
    id: 'REQ-CSS-013', title: 'Privacy and Data Protection', group: 'quality', actor: 'Residents, management and administrators',
    description: 'CCTV coverage shall be limited to public and common areas. Residents shall be informed through appropriate signage and notification procedures. Footage ownership, permitted use, retention and deletion rules shall be documented and enforced.',
  },
  {
    id: 'REQ-CSS-014', title: 'Data Security', group: 'quality', actor: 'System-wide',
    description: 'Surveillance data and user information shall be protected against unauthorised access, disclosure, alteration and misuse. Access controls and encryption shall be applied where supported by the selected platform.',
  },
  {
    id: 'REQ-CSS-015', title: 'Reliability and Availability', group: 'quality', actor: 'Operations and maintenance teams',
    description: 'The System shall provide dependable monitoring and recording during estate operating needs. Camera, network, NVR and LPR faults shall be detectable and addressed through maintenance and inspection procedures.',
  },
  {
    id: 'REQ-CSS-016', title: 'Performance', group: 'quality', actor: 'System and network administrators',
    description: 'The network and storage design shall support the required transmission and retrieval of footage. Camera resolution, coverage, LPR performance and network bandwidth shall be validated during pilot testing, including low-light and variable-traffic conditions.',
  },
  {
    id: 'REQ-CSS-017', title: 'Audit Trail', group: 'quality', actor: 'Administrators and authorised management',
    description: 'The System shall maintain audit records for significant user actions, footage access and administrative changes. Audit records shall be protected from unauthorised modification and retained according to policy.',
  },
  {
    id: 'REQ-CSS-018', title: 'Usability', group: 'quality', actor: 'Residents and estate staff',
    description: 'The user interface and workflows shall be understandable to residents and estate staff. Training and clear operating instructions shall be provided for CCTV monitoring, QR patrol check-ins and repair-order handling.',
  },
  {
    id: 'REQ-CSS-019', title: 'Environmental Suitability', group: 'quality', actor: 'Outdoor equipment and maintenance teams',
    description: 'Outdoor cameras and related equipment shall use weather-resistant housings and mounts suitable for exposure to sun, rain and dust. Equipment power consumption should be minimised.',
  },
  {
    id: 'REQ-CSS-020', title: 'Maintainability', group: 'quality', actor: 'System and maintenance administrators',
    description: 'The System shall support routine inspection, maintenance and replacement of cameras, network equipment, NVR storage and software components with minimal disruption to estate operations.',
  },
  {
    id: 'REQ-CSS-021', title: 'Real-Time Video Monitoring', group: 'alarm', actor: 'AI camera, CCTV, management and security',
    description: 'The AI camera and CCTV system shall support real-time video monitoring of designated estate areas.',
  },
  {
    id: 'REQ-CSS-022', title: 'Unusual Event Detection and Alarm', group: 'alarm', actor: 'AI camera, CCTV and management',
    description: 'When an unusual event is detected, the System shall generate an alarm and store the related footage.',
  },
  {
    id: 'REQ-CSS-023', title: 'Alarm and Resident Report Verification', group: 'alarm', actor: 'Management',
    description: 'Management can receive alarms and resident reports and verify whether each event is valid. Invalid reports may be discarded; valid alarms shall be forwarded to the police workflow.',
  },
  {
    id: 'REQ-CSS-024', title: 'Police Incident Handling and Disposal Record', group: 'alarm', actor: 'Police officer',
    description: 'The System shall support receipt of forwarded valid alarms, assessment of emergency priority, incident handling and recording of the disposal result.',
  },
  {
    id: 'REQ-CSS-025', title: 'Event Archive and Community Safety Notice', group: 'alarm', actor: 'Management and owners or residents',
    description: 'Management can archive event records and release community safety notices. Owners and residents shall be able to view published notices and provide feedback.',
  },
]

export interface Workflow {
  id: string
  number: string
  title: string
  shortTitle: string
  req: string
  actors: string
  summary: string
  steps: string[]
}

export const workflows: Workflow[] = [
  {
    id: 'damage', number: '01', title: 'Facility damage reporting', shortTitle: 'Report damage', req: 'REQ-CSS-001',
    actors: 'Residents · Property staff',
    summary: 'A clear reporting path turns a resident’s observation into an actionable estate record.',
    steps: ['Identify facility damage and its location.', 'Submit a description and supporting details.', 'CSS records the report for authorised staff.', 'Property reviews the issue and coordinates follow-up.'],
  },
  {
    id: 'footage', number: '02', title: 'Monitoring footage review', shortTitle: 'Review footage', req: 'REQ-CSS-002 · REQ-CSS-008',
    actors: 'Security · Authorised property staff',
    summary: 'Footage retrieval is purposeful, permission-checked and traceable.',
    steps: ['Authenticate as an authorised user.', 'Select a permitted camera and time range.', 'Retrieve available footage from NVR storage.', 'Record footage access in the audit trail.'],
  },
  {
    id: 'patrol', number: '03', title: 'Community security patrols', shortTitle: 'Scan patrols', req: 'REQ-CSS-003',
    actors: 'Patrol team · Supervisors',
    summary: 'QR checkpoints create a verifiable record of patrol coverage and completion.',
    steps: ['Start the assigned patrol.', 'Visit a designated checkpoint.', 'Scan the checkpoint QR code.', 'Record checkpoint identity and check-in time for supervisor review.'],
  },
  {
    id: 'communication', number: '04', title: 'Resident communication', shortTitle: 'Communicate', req: 'REQ-CSS-004',
    actors: 'Residents · Property staff',
    summary: 'Estate communication remains connected to the relevant issue and response.',
    steps: ['Resident submits a question or issue.', 'CSS records and routes the communication.', 'Property responds or coordinates with the relevant team.', 'Resident receives the response or status update.'],
  },
  {
    id: 'inspection', number: '05', title: 'Inspection log management', shortTitle: 'Log inspections', req: 'REQ-CSS-005',
    actors: 'Patrol · Property · Security staff',
    summary: 'Inspection observations become structured operational records rather than isolated notes.',
    steps: ['Select the checkpoint or inspection location.', 'Enter observations and the inspection time.', 'Link the entry to a patrol activity where appropriate.', 'Review records and follow up reported issues.'],
  },
  {
    id: 'repair', number: '06', title: 'Repair order handling', shortTitle: 'Handle repairs', req: 'REQ-CSS-006',
    actors: 'Property · Maintenance staff',
    summary: 'Repair progress remains visible from assignment through completion or follow-up.',
    steps: ['Review the reported issue and repair order.', 'Inspect and carry out the assigned work.', 'Update progress and add handling notes.', 'Record completion or further follow-up requirements.'],
  },
]

export interface IncidentStep {
  id: string
  lane: string
  title: string
  req: string
  description: string
  branch?: string
}

export const incidentSteps: IncidentStep[] = [
  { id: 'monitor', lane: 'AI camera / CCTV', title: 'Continuous monitoring', req: 'REQ-CSS-021', description: 'Designated estate areas are monitored in real time through the AI camera and CCTV lane.', branch: 'No unusual event → monitoring continues.' },
  { id: 'detect', lane: 'AI camera / CCTV', title: 'Detect, alarm and retain', req: 'REQ-CSS-022', description: 'When an unusual event is detected, CSS generates an alarm and stores the related footage for review.' },
  { id: 'verify', lane: 'Management', title: 'Receive and verify', req: 'REQ-CSS-023', description: 'Management receives the alarm or resident report and records whether the event is valid.', branch: 'Invalid report → discard · Valid alarm → forward to police.' },
  { id: 'respond', lane: 'Police officer', title: 'Assess and respond', req: 'REQ-CSS-024', description: 'The police officer receives the valid alarm, assesses emergency priority, attends the scene and handles the incident.' },
  { id: 'disposal', lane: 'Police officer', title: 'Record disposal result', req: 'REQ-CSS-024', description: 'The disposal result is entered so the operational response can be retained and reviewed.' },
  { id: 'archive', lane: 'Management', title: 'Archive and publish', req: 'REQ-CSS-025', description: 'Management archives the event record and releases a community safety notice.' },
  { id: 'feedback', lane: 'Owner / Resident', title: 'View and give feedback', req: 'REQ-CSS-025', description: 'Owners and residents can view the published notice, provide feedback or submit a suspicious report for verification.' },
]

export const designDecisions = [
  'Confirm camera locations, quantities, field of view and coverage through a site survey.',
  'Confirm NVR capacity, footage retention, backup and deletion procedures.',
  'Define the detailed role-permission matrix for every estate role.',
  'Confirm the resident communication channel and any estate-platform integration.',
  'Define repair-order statuses, assignment rules, notifications and closure approval.',
  'Confirm LPR accuracy acceptance criteria and handling of uncertain recognition.',
  'Approve footage ownership, signage, privacy notices and authorised purposes.',
]

export const modelClarifications = [
  'Confirm whether unusual-event detection uses camera analytics, central software or an operator.',
  'Confirm the criteria and authority for classifying an alarm or report as valid.',
  'Confirm the approved channel and interface for forwarding alarms to police.',
  'Confirm archive access, retention and authority to release community notices.',
  'Confirm whether resident feedback becomes a formal case record requiring response.',
  'Confirm that all actor labels match the agreed estate roles.',
]

export const team = [
  { name: 'Chen Mingshen', role: 'Team Lead' },
  { name: 'Sun Jiangnan', role: 'Project Member' },
  { name: 'Jin Yufeng', role: 'Project Member' },
  { name: 'YAN Tanghong', role: 'Project Member' },
]
