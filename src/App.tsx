import { BrowserRouter, Route, Routes } from "react-router";
import Detail from "./Pages/Detail.tsx";
import Home from "./Pages/Home.tsx";

function App() {
    /*
    routing처리
    1. BrowserRouter-> provider(제공자)를 먼저 호출해야함.
    2.실제로 Route를 처리하는 부분은 Routes로 감싸줘야함 .
    3.실제 Route처리를 해주기 위해 Route컴포넌트를 사용하며, 그 속성은 path와 element로 구성함.
     */
    return <BrowserRouter>
        <Routes>
            <Route path={"/detail/:id"} element={<Detail/>}/>
            <Route path={"/"} element={<Home />}/>
        </Routes>
    </BrowserRouter>;
}

export default App;
