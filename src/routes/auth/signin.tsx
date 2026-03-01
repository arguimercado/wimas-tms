import { createFileRoute } from "@tanstack/react-router";
import FormSignin from "#/features/authentications/form-signin";

export const Route = createFileRoute("/auth/signin")({
  component: RouteComponent,
  errorComponent: () => <div>Something went wrong</div>,
});

function RouteComponent() {
  return (
    <FormSignin />
    
  );
}
