import Link from "next/link";

export default function Home() {
    return (
      <>
        {/*<h1>메인 페이지입니다!</h1>*/}
        <nav style={{ textAlign: "center" }}>
          <Link href="/movieRank">박스오피스 영화 순위 보러 가기</Link>
        </nav>
      </>
    );
}