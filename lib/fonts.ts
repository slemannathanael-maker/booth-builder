export interface FontPairing {
  id: string;
  name: string;
  description: string;
  heading: string;
  body: string;
  importUrl: string;
  headingCss: string;
  bodyCss: string;
  sampleHeading: string;
}

export const fontPairings: FontPairing[] = [
  {
    id: "editorial",
    name: "Editorial",
    description: "Serif headlines, clean body",
    heading: "Playfair Display",
    body: "Inter",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap",
    headingCss: "'Playfair Display', Georgia, serif",
    bodyCss: "'Inter', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Clean geometric throughout",
    heading: "Montserrat",
    body: "Montserrat",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap",
    headingCss: "'Montserrat', system-ui, sans-serif",
    bodyCss: "'Montserrat', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
  {
    id: "luxury",
    name: "Luxury",
    description: "Elegant Cormorant with Jost body",
    heading: "Cormorant Garamond",
    body: "Jost",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap",
    headingCss: "'Cormorant Garamond', Georgia, serif",
    bodyCss: "'Jost', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
  {
    id: "friendly",
    name: "Friendly",
    description: "Rounded, warm, approachable",
    heading: "Nunito",
    body: "Nunito",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400&display=swap",
    headingCss: "'Nunito', system-ui, sans-serif",
    bodyCss: "'Nunito', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
  {
    id: "bold",
    name: "Bold",
    description: "Strong Oswald headlines, Source Sans body",
    heading: "Oswald",
    body: "Source Sans 3",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Source+Sans+3:ital,wght@0,300;0,400;0,600;1,400&display=swap",
    headingCss: "'Oswald', system-ui, sans-serif",
    bodyCss: "'Source Sans 3', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
  {
    id: "dm",
    name: "Precise",
    description: "DM Serif headlines, DM Sans body",
    heading: "DM Serif Display",
    body: "DM Sans",
    importUrl:
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap",
    headingCss: "'DM Serif Display', Georgia, serif",
    bodyCss: "'DM Sans', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
  {
    id: "vintage",
    name: "Vintage",
    description: "Libre Baskerville with Lato",
    heading: "Libre Baskerville",
    body: "Lato",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lato:ital,wght@0,300;0,400;0,700;1,400&display=swap",
    headingCss: "'Libre Baskerville', Georgia, serif",
    bodyCss: "'Lato', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
  {
    id: "contemporary",
    name: "Contemporary",
    description: "Raleway headlines, Open Sans body",
    heading: "Raleway",
    body: "Open Sans",
    importUrl:
      "https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Open+Sans:ital,wght@0,300;0,400;0,600;1,400&display=swap",
    headingCss: "'Raleway', system-ui, sans-serif",
    bodyCss: "'Open Sans', system-ui, sans-serif",
    sampleHeading: "Every Moment Remembered",
  },
];
