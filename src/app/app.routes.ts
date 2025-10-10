import { Routes } from "@angular/router";
import { Landingpage } from "./pages/landingpage/landingpage";
import { UsPage } from "./pages/us-page/us-page";
import { HomePage } from "./pages/home-page/home-page";
import { Shell } from "./ui/shell/shell";
import { AcademyPage } from "./pages/academy-page/academy-page";
import { ServicesPage } from "./pages/services-page/services-page";
import { ContactPage } from "./pages/contact-page/contact-page";
import { CertificatePage } from "./pages/academy-page/certificate-page/certificate-page";
import { DiplomaPage } from "./pages/academy-page/diploma-page/diploma-page";
import { WorkshopPage } from "./pages/academy-page/workshop-page/workshop-page";
import { ShopPage } from "./pages/shop-page/shop-page";

export const routes: Routes = [
  {
    path: "",
    component: Shell,
    children: [
      {
        path: "",
        component: HomePage,
        title: "Wonderglam",
      },
      {
        path: "nosotros",
        component: UsPage,
        title: "Wonderglam • Nosotros",
      },
      {
        path: "academia/diplomados",
        component: DiplomaPage,
        title: "Wonderglam • Diplomados",
      },
      {
        path: "academia/talleres",
        component: WorkshopPage,
        title: "Wonderglam • Talleres",
      },
      {
        path: "academia/certificaciones",
        component: CertificatePage,
        title: "Wonderglam • Certificaciones",
      },
      {
        path: "academia",
        component: AcademyPage,
        title: "Wonderglam • Academia",
      },
      {
        path: "servicios",
        component: ServicesPage,
        title: "Wonderglam • Servicios",
      },
      {
        path: "shop",
        component: ShopPage,
        title: "Wonderglam • Shop",
      },
      {
        path: "contacto",
        component: ContactPage,
        title: "Wonderglam • Contacto",
      },
    ],
  },
  {
    path: "landing-page",
    component: Landingpage,
    title: "It's time for you to leave a mark in THE MAKE-UP history",
  },
];
