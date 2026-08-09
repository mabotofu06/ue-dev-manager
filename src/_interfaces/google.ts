export interface Task {
    id: string;
    title: string;
    notes: string;
    due?: Date;
    updated: Date;
}