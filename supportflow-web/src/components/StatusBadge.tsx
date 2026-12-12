import { Tag } from 'antd'
import type { Priority, Status } from '../types'
const statusLabels: Record<Status, string> = { OPEN: 'Open', ASSIGNED: 'Assigned', IN_PROGRESS: 'In progress', WAITING: 'Waiting', RESOLVED: 'Resolved', CLOSED: 'Closed' }
export function StatusBadge({ status }: { status: Status }) { return <Tag className={`status status-${status.toLowerCase()}`}>{statusLabels[status]}</Tag> }
export function PriorityBadge({ priority }: { priority: Priority }) { return <span className={`priority priority-${priority.toLowerCase()}`}><i />{priority[0] + priority.slice(1).toLowerCase()}</span> }
