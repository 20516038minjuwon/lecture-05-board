import { useEffect, useState } from "react";
    /*
        1. typescript 이므로 받아오는 데이터에 대한 타입입력
    */
type Post ={
    userId:number;
    id:number;
    title:string;
    body:string;
}
type ApiResponse = Post[];

function Home() {
    /*
        2. state를 무엇을 잡아서 해야하는가 ?
        -> loading, list로 잡음
    */
    const[loading, setLoading] = useState(true);
    const[list, setList] = useState<Post[]>([]);
    /*
         3. fetch 작업에 대한 코드 작성
         글목록을 받아오는 API : https://jsonplaceholder.typicode.com/posts
         fetch -> javascript 기본함수. import 불필요하는 비동기 함수
         fetch().then().then() 형식의 메소드 체인

         초기 렌더링 때, 일단 실행이 되지 않고 렌더링이 끝난 후 실행
         useEffect로 감싸주면 안에 기록한 것은 state의 변경 때 발생되는 리렌더링과 별개로 동작
         다시 실행되는 조건은 [] (의존성) 안에 있는 것이 변경되었을 때만
    */
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data:ApiResponse)=>{
                setList(data);
                setLoading(false);
            })
    },[])
    /*
        4. 화면 출력 코드 작성
    */
    return <>

    </>;
}

export default Home;