type Entry = {
  date: { start: string; end: string };
  title: string;
  organization: { name: string; url: string };
  location: string;
  responsibilities: string[];
};

export type Job = Entry & { note: string };

export type School = Entry;
