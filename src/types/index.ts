export interface Task {
    id: string;
    title: string;
    status: 'open' | 'in_progress' | 'done';
    priority: 'low' | 'medium' | 'high';
    createdAt: any;
}

// NEW: Citation Interface
export interface Citation {
    id: string;
    businessName: string;
    directory: string; // e.g., Yelp, Google, Bing
    listingUrl: string;
    status: 'pending' | 'live' | 'issue';
    notes?: string;
    createdAt: any;
}
