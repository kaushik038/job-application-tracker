type Job = {
  id: string;
  company: string;
  title: string;
  type: string;
  salary: number;
  location: {
    lat: number;
    lon: number;
  };
};
