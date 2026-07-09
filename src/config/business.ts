export const business = {
  name: "IanyRoute",
  legalName: null,
  url: "https://ianyroute.ro",
  preferredHost: "ianyroute.ro",
  locale: "ro_RO",
  language: "ro",
  telephoneDisplay: "0752 335 641",
  telephone: "+40752335641",
  email: "ianyroute@yahoo.com",
  emailVerified: false,
  address: null,
  addressVerified: false,
  city: "Botoșani",
  country: "RO",
  latitude: 47.710361371199646,
  longitude: 26.68498697694077,
  mapsUrl: "https://share.google/WmNputyuXMNomVOBL",
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
} as const;

export const canonicalPath = (pathname: string) => {
  if (pathname === "/") return "/";
  return `${pathname.replace(/\/+$/, "")}/`;
};
