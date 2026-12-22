import { createApplication } from './app';
import { environment } from './config/environment';

function startServer(): void {
  const application = createApplication();

  application.listen(environment.port, () => {
    console.log(
      `Ketabi backend listening on http://localhost:${environment.port} (${environment.nodeEnvironment})`
    );
  });
}

startServer();
