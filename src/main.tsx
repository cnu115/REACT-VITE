import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ApolloClient } from '@apollo/client'
import { HttpLink } from '@apollo/client'
import { InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { RouterProvider } from 'react-router-dom'
import router from './router.tsx'
import { AuthProvider } from './context/AuthContext.tsx'
import { SetContextLink } from '@apollo/client/link/context'
import { from } from '@apollo/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Provider } from 'react-redux'
import store from './redux/store.tsx'



const httpLink = new HttpLink({ uri: "http://localhost:4000/" });

const authLink = new SetContextLink((prevContext) => {
    const token = localStorage.getItem('token');
    return {
      headers: {
        ...prevContext.headers,
        authorization: token ? `Bearer ${token}` : ''
      }
    }
})

const client = new ApolloClient({
  link: from([authLink, httpLink]),
  cache: new InMemoryCache()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <Provider store={store}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
      </Provider>
    </ApolloProvider>
  </StrictMode>,
)
