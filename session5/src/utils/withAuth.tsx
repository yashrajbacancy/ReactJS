import React from "react";
type AuthProps = {
  token?: string | null;
};
function withAuth<T extends Object>(Component: React.ComponentType<T>) {
  return function AuthenticatedComponent(props: T & AuthProps) {
    if (props.token) {
      return <Component {...props} />;
    }
    return <h1>Please login to access this page</h1>;
  };
}
export default withAuth;