import homeRouter from "../modules/home/home.routes.js";
import diagnosticsRouter from "../modules/diagnostics/diagnostics.router.js";
import usersRouter from "../modules/users/users.router.js";
import getHomeViewModel from '../modules/home/home.service.js';

const domainRoutes = [
  { basePath: "/", router: homeRouter, viewModel: getHomeViewModel },
  { basePath: "/users", router: usersRouter },
  {
    basePath: "/",
    router: diagnosticsRouter,
    enabled: process.env.NODE_ENV !== "production",
  },
];


export default function addRoutes(app) {
  domainRoutes
    .filter(({ enabled = true }) => enabled)
    .forEach(({ basePath, router }) => {
      app.use(basePath, router);
    });
}

