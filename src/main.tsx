import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ApolloClient } from '@apollo/client'
import { HttpLink } from '@apollo/client'
import { InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'

const httpLink = new HttpLink({ uri: "http://localhost:4000/" });

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache
})

// client
//   .query({
//     query: gql`
//       query getUser($id: ID!) {
//         getUser(id: $id){
//           id
//           name
//         }
//       }
//     `,
//     variables: {
//       id: 1
//     }
//   })
//   .then((result) => console.log(result));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </StrictMode>,
)
