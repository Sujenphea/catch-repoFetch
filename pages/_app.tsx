import { AppProps } from "next/app"
import Head from "next/head"

import "../styles/global.css"

/* -------------------------------------------------------------------------- */
/*                                    main                                    */
/* -------------------------------------------------------------------------- */
export default function App(props: AppProps) {
  return (
    <>
      <Head>
        <title>Template</title>
      </Head>

      <props.Component {...props.pageProps} />
    </>
  )
}
