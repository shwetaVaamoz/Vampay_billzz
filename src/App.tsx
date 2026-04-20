import Layout from "./Layout/Layout";
import BackgroundWrapper from "../src/constants/BackgroundWrapper/BackgroundWrapper";

import RoutesLink from "./Routes/Route";

function App() {
  return (
    <BackgroundWrapper>
      <Layout>
        <RoutesLink />
      </Layout>
    </BackgroundWrapper>
  );
}

export default App;
