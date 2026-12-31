// Single source of truth for the company facts shown on the homepage.

export const stats = [
  { value: "3+", label: "Years of Excellence" },
  { value: "10+", label: "Products Built" },
  { value: "Local & Global", label: "Customers Served" },
  { value: "2", label: "Offices: Sri Lanka & UK" },
];

const logo = (file) => `/customers/web/${file}.webp`;

export const customers = [
  { name: "AAA Service Station", logo: logo("aaa-service-station") },
  { name: "AKR & Sons", logo: logo("akr-and-sons") },
  { name: "GW Auto Care", logo: logo("gw-auto-care") },
  { name: "MN Auto Care", logo: logo("mn-auto-care"), dark: true },
  { name: "Susil Autozone Electricals", logo: logo("susil-autozone") },
  { name: "Torque Nimal Auto Service Center", logo: logo("torque-nimal-auto") },
  { name: "Victory Auto Service", logo: logo("victory-auto-service") },
  { name: "Yasiru Motors & Service Center", logo: logo("yasiru-motors") },
  { name: "Sajith Rice Mill", logo: logo("sajith-rice-mill") },
];
