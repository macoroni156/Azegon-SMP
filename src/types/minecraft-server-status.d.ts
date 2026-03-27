declare module "minecraft-server-status" {
  type McapiResponse = {
    status?: string;
    error?: string;
    online?: boolean;
    motd?: string;
    players?: {
      max?: number;
      now?: number;
    };
    server?: {
      name?: string;
      protocol?: number;
    };
    last_online?: number;
    last_updated?: number;
    duration?: number;
  };

  export default function status(
    ip: string,
    port: number,
    callback: (response: McapiResponse) => void,
  ): void;
}

