export const MAX_TESTS_PER_DAY = 2;

const intervals = [1, 3, 5, 10, 20];

export interface RevisionEntry {
    topicId: string;
    date: string;
    stage: number;
}

export function scheduleRevisions(
    topicId: string,
    startDate: Date,
    existingSchedule: RevisionEntry[]
): RevisionEntry[] {
    const newEntries: RevisionEntry[] = [];

    intervals.forEach((gap, index) => {
        let proposedDate = new Date(startDate);
        proposedDate.setDate(proposedDate.getDate() + gap);

        // load balancing
        while (
            existingSchedule.filter(
                (e) => e.date === proposedDate.toDateString()
            ).length >= MAX_TESTS_PER_DAY
        ) {
            proposedDate.setDate(proposedDate.getDate() + 1);
        }

        const entry: RevisionEntry = {
            topicId,
            date: proposedDate.toDateString(),
            stage: index + 1,
        };

        existingSchedule.push(entry);
        newEntries.push(entry);
    });

    return newEntries;
}