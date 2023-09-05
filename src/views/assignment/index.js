import React from 'react'
import { Route, Switch } from 'react-router-dom'

// const View3 = React.lazy(() => import('./view3'))
const View = React.lazy(() => import('./view'))
const Detail = React.lazy(() => import('./detail'))

const Assignment = () => {
//   const { permission_view,permission_edit,permission_add } = SESSION.PERMISSION
  return (
    <Switch>
      {/* {permission_view === '1' ? <Route path={`/news/detail/:code`} render={props => <Detail {...props} {...SESSION} />} /> : null}
      {permission_edit === '1' ?  <Route path={`/news/update/:code`} render={props => <Update {...props} {...SESSION} />} /> : null}
  {permission_add === '1' ? <Route path={`/news/insert`} render={props => <Insert {...props} {...SESSION} />} /> : null }*/ }
      <Route path={`/assignment/view`} render={props => <View {...props}  />} /> 
      <Route path={`/assignment/detail/:code`} render={props => <Detail {...props}  />} /> 
      <Route path={`/`} render={props => <View {...props}  />} />
    </Switch>
  )
}

export default Assignment