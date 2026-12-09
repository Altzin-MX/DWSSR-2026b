import homeRouter from "../modules/home/home.routes.js";
import diagnosticsRouter from "../modules/diagnostics/diagnostics.router.js";
import usersRouter from "../modules/users/users.routes.js";
import projectsRouter from "../modules/projects/projects.routes.js";

const domainRoutes = [
  { basePath: "/", router: homeRouter, enabled: true },
  { basePath: "/users", router: usersRouter, enabled: true },
  { basePath: "/projects", router: projectsRouter, enabled: true },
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
