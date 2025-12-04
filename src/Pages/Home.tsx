import { useEffect, useState } from "react";
import { Link } from "react-router";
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

        삼항연산자가 아닌 이 코드를 활용
        if(loading){
            return<div>Loading ...</div>;
        }
        return<></>;
        //loading이 true라면, if안에 있는 return이 실행되어 컴포넌트 종료
       //loading이 false라면, if를 지나쳐서 아래에 있는 return이 실행되며 컴포넌트 종료
    */
    if (loading){
        return <div>Loading...</div>;
    }
    return <>
        <div>
            <h1>게시판</h1>
            <ul>
                {/*
                    array값, 변수 또는 state에는 .map(함수)메소드를 이용할 수 있음
                    list.map((item,index,array)=>{})형태가 기본
                    필요없는 매개변수는 지워줘도 되지만,자리는 꼭 지켜줘야 함
                    만약 item이 필요가 없다면 _ 로 써줄 수 있음
                    return 되는 최상한 컴포넌트는 key속성을 써야하며,
                    그 map으로 생성되는 것들의 고유값이 들어가야함.
                */}
                {list.map((item,index)=>{
                    return <li key={index}>
                        {/*
                            우리가 원하는 주소 : /detail/ ...
                            연결 연산자로 표현 : "/detail/" + item.id (string+number=string)
                            백틱을 이용한 템플릿 리터럴 : '/detail/${item.id}'
                        */}
                        <Link to={`/detail/${item.id}`}>{item.title}</Link>
                        <hr/>
                    </li>;
                })}
            </ul>
        </div>
    </>;
}

export default Home;