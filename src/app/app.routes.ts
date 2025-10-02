import { Routes } from "@angular/router";
import { Landingpage } from "./pages/landingpage/landingpage";
import { UsPage } from "./pages/us-page/us-page";
import { HomePage } from "./pages/home-page/home-page";
import { Shell } from "./ui/shell/shell";
import { AcademyPage } from "./pages/academy-page/academy-page";
import { ServicesPage } from "./pages/services-page/services-page";
import { ContactPage } from "./pages/contact-page/contact-page";

export const routes: Routes = [
  {
    path: "",
    component: Shell,
    children: [
      {
        path: "",
        component: HomePage,
      },
      {
        path: "nosotros",
        component: UsPage,
      },
      {
        path: "academia",
        component: AcademyPage,
      },
      {
        path: "servicios",
        component: ServicesPage,
      },
      {
        path: "contacto",
        component: ContactPage,
      },
    ],
  },
  {
    path: "landing-page",
    component: Landingpage,
  },
];
