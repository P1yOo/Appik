export type Status = 'On Track' | 'In Review' | 'At Risk'

export const projects = [
  { id: 'kerta-identity', name: 'Kerta Living — Brand Identity', client: 'Kerta Living', category: 'Brand Identity', status: 'On Track' as Status, progress: 75, due: 'Oct 28, 2026', team: ['EV', 'MC', 'RP'] },
  { id: 'sora-launch', name: 'Sora Audio — Launch Campaign', client: 'Sora Audio', category: 'Social Campaign', status: 'In Review' as Status, progress: 90, due: 'Nov 04, 2026', team: ['ML', 'JV', 'ST', 'AP'] },
  { id: 'norden-packaging', name: 'Norden Studio — Packaging System', client: 'Norden Studio', category: 'Brand Identity', status: 'On Track' as Status, progress: 45, due: 'Nov 15, 2026', team: ['MC', 'AP'] },
  { id: 'monolith-issue09', name: 'Monolith Magazine — Issue 09', client: 'Monolith Press', category: 'Content Production', status: 'At Risk' as Status, progress: 30, due: 'Nov 20, 2026', team: ['EV', 'ST', 'ML'] },
  { id: 'kova-visual', name: 'Kova Architects — Visual Identity', client: 'Kova Architects', category: 'Brand Identity', status: 'On Track' as Status, progress: 60, due: 'Nov 28, 2026', team: ['RP', 'JV'] },
  { id: 'vespera-lookbook', name: 'Vespera — Editorial Lookbook', client: 'Vespera Studio', category: 'Content Production', status: 'In Review' as Status, progress: 85, due: 'Dec 02, 2026', team: ['ST', 'AP'] },
]

export type Task = {
  id: string; code: string; title: string; tag: string; client: string
  priority: 'Urgent' | 'High' | 'Medium' | 'Low'
  status: 'To Do' | 'In Progress' | 'In Review' | 'Completed'
  approval: 'Draft' | 'Internal Review' | 'Client Review' | 'Revision Requested' | 'Approved'
  due: string; group: 'Today' | 'Upcoming' | 'Overdue' | 'Completed'
}

export const tasks: Task[] = [
  { id: 'APP-402', code: 'AP-402', title: '12 Instagram Posts — Slow Living Campaign', tag: 'Carousel & Copy', client: 'Kerta Living', priority: 'Urgent', status: 'In Progress', approval: 'Client Review', due: 'Today', group: 'Today' },
  { id: 'APP-405', code: 'AP-405', title: '4 Reels Video Editing', tag: 'Editorial System', client: 'Kerta Living', priority: 'High', status: 'In Review', approval: 'Internal Review', due: 'Today', group: 'Today' },
  { id: 'APP-204', code: 'AP-309', title: 'Brand Guidelines Typography', tag: 'Editorial System', client: 'Studio Aura', priority: 'High', status: 'In Progress', approval: 'Revision Requested', due: 'Oct 18', group: 'Overdue' },
  { id: 'APP-411', code: 'AP-411', title: 'Photoshoot Talent Coordination', tag: 'Production', client: 'Nusa Coffee', priority: 'Medium', status: 'To Do', approval: 'Draft', due: 'Oct 24', group: 'Upcoming' },
  { id: 'APP-414', code: 'AP-414', title: 'Q3 Packaging Die-Line Specs', tag: 'Print Production', client: 'Nusa Coffee', priority: 'Low', status: 'In Review', approval: 'Approved', due: 'Oct 24', group: 'Upcoming' },
  { id: 'APP-398', code: 'AP-398', title: 'Motion Reel Storyboard', tag: 'Art Direction', client: 'Studio Aura', priority: 'Medium', status: 'Completed', approval: 'Approved', due: 'Oct 15', group: 'Completed' },
]

export const clients = [
  { id: 'kerta', initials: 'KL', name: 'Kerta Living', industry: 'Architecture', status: 'Active', lead: 'Maya Lin', projects: 3, dark: false },
  { id: 'nusa', initials: 'NC', name: 'Nusa Coffee', industry: 'Hospitality', status: 'Active', lead: 'Julian Vance', projects: 2, dark: false },
  { id: 'aura', initials: 'SA', name: 'Studio Aura', industry: 'Wellness', status: 'Active', lead: 'Elena Rostova', projects: 4, dark: true },
  { id: 'veloce', initials: 'VA', name: 'Veloce Apparel', industry: 'Fashion', status: 'On Hold', lead: 'Marcus Chen', projects: 1, dark: false },
  { id: 'tanah', initials: 'TC', name: 'Tanah Ceramics', industry: 'Craft & Objects', status: 'Active', lead: 'Sora Takahashi', projects: 2, dark: true },
  { id: 'ruang', initials: 'RK', name: 'Ruang Kopi', industry: 'Hospitality', status: 'Active', lead: 'Arjun Patel', projects: 1, dark: false },
  { id: 'kanso', initials: 'KB', name: 'Kanso Botanicals', industry: 'Botanicals', status: 'Active', lead: 'Maya Lin', projects: 2, dark: true },
  { id: 'monolith', initials: 'MA', name: 'Monolith Audio', industry: 'Hardware', status: 'On Hold', lead: 'Julian Vance', projects: 1, dark: false },
]

export const team = [
  { name: 'Maya Lin', email: 'maya.lin@appik.studio', role: 'Creative Director', dept: 'Creative', projects: 4, tasks: 14, load: 80 },
  { name: 'Elena Vance', email: 'elena.vance@appik.studio', role: 'Senior Designer', dept: 'Design', projects: 3, tasks: 11, load: 70 },
  { name: 'Julian Vance', email: 'julian.vance@appik.studio', role: 'Account Executive', dept: 'Account Management', projects: 5, tasks: 9, load: 60 },
  { name: 'Marcus Chen', email: 'marcus.chen@appik.studio', role: 'Video Producer', dept: 'Production', projects: 2, tasks: 16, load: 90 },
  { name: 'Sora Takahashi', email: 'sora.t@appik.studio', role: 'Content Strategist', dept: 'Content', projects: 3, tasks: 8, load: 50 },
  { name: 'Arjun Patel', email: 'arjun.patel@appik.studio', role: 'Brand Designer', dept: 'Design', projects: 4, tasks: 12, load: 70 },
]

export const inbox = [
  { id: 1, group: 'Today', who: 'Elena Vance (Client)', text: 'requested a revision on', target: 'Brand Guidelines Typography', meta: 'Studio Aura', time: '14m ago', tag: 'Revision Requested', type: 'Feedback', unread: true },
  { id: 2, group: 'Today', who: 'Maya Lin', text: 'mentioned you in', target: '12 Instagram Posts — Slow Living Campaign', meta: 'Kerta Living', time: '1h ago', tag: 'Mention', type: 'Mentions', unread: true },
  { id: 3, group: 'Today', who: 'Julian Vance', text: 'assigned you to', target: 'Photoshoot Talent Coordination', meta: 'Nusa Coffee', time: '3h ago', tag: 'Assignment', type: 'Assignments', unread: true },
  { id: 4, group: 'Today', who: 'Client', text: 'approved', target: 'Photoshoot Moodboard', meta: 'Kerta Living', time: '5h ago', tag: 'Approved', type: 'Feedback', unread: true },
  { id: 5, group: 'Yesterday', who: 'Sora Takahashi', text: 'uploaded 4 new files to', target: 'Q3 Packaging Die-Line Specs', meta: 'Nusa Coffee', time: 'Yesterday', tag: '', type: 'Mentions', unread: false },
  { id: 6, group: 'Yesterday', who: 'System', text: 'Deadline updated for', target: '4 Reels Video Editing (Moved to Today)', meta: 'Kerta Living', time: 'Yesterday', tag: '', type: 'Assignments', unread: false },
]

export const boardCols = [
  { name: 'Backlog', cards: [
    { tag: 'Strategy', title: 'Influencer Seeding List', badge: 'Internal Review', by: 'ML' },
    { tag: 'Audio', title: 'Ambient Soundscape Licensing', badge: 'Internal Review', by: 'MC' } ] },
  { name: 'To Do', cards: [
    { tag: 'Copywriting', title: 'Copywriting Caption Batch 1', badge: 'Internal Review', by: 'ST' },
    { tag: 'Paid Social', title: 'Story Cutdowns (9:16)', badge: 'Internal Review', by: 'AP' } ] },
  { name: 'In Progress', cards: [
    { tag: 'Design', title: '12 Instagram Posts Design', badge: 'Internal Review', by: 'EV' },
    { tag: 'Motion', title: '4 Reels Editing', badge: 'Internal Review', by: 'MC' } ] },
  { name: 'In Review', cards: [
    { tag: 'Art Direction', title: 'Carousel Typography System', badge: 'Client Review', by: 'RP' } ] },
  { name: 'Approved', cards: [
    { tag: 'Art Direction', title: 'Photoshoot Moodboard', badge: 'Approved', by: 'ML' },
    { tag: 'Brief', title: 'Campaign Tone & Pillar Matrix', badge: 'Approved', by: 'ST' } ] },
]

export const calendarEvents: Record<number, { ch: string; title: string; badge: string }[]> = {
  1: [{ ch: 'IG', title: 'Kerta Living — IG Carousel', badge: 'Published' }],
  2: [{ ch: 'STUDIO', title: 'Nusa Coffee — Photoshoot', badge: 'Approved' }],
  5: [{ ch: 'TIKTOK', title: 'Kerta Living — Reel #02', badge: 'Client Review' }],
  7: [{ ch: 'PRINT', title: 'Sora Botanics — Packaging Deck', badge: 'Internal Review' }],
  8: [{ ch: 'WEB', title: 'Nusa Coffee — Autumn Launch', badge: 'Approved' }],
  12: [{ ch: 'IG', title: 'Kerta Living — Reel #02', badge: 'Approved' }],
  14: [{ ch: 'WEB', title: 'Veloce Studio — Lookbook', badge: 'Client Review' }],
  16: [{ ch: 'YT', title: 'Nusa Coffee — BTS Cut', badge: 'Internal Review' }],
  20: [{ ch: 'PRINT', title: 'Sora Botanics — OOH Posters', badge: 'Approved' }],
  22: [{ ch: 'IG', title: 'Kerta Living — Holiday Teaser', badge: 'Internal Review' }],
  26: [{ ch: 'IG', title: 'Veloce Studio — Editorial', badge: 'Client Review' }],
  29: [{ ch: 'YT', title: 'Nusa Coffee — Roastery Film', badge: 'Approved' }],
}
