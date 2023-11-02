import React from 'react'
import { Route, Switch } from 'react-router-dom'

// const View3 = React.lazy(() => import('./view3'))
const View = React.lazy(() => import('./view'))
const Insert = React.lazy(() => import('./insert'))
const Update = React.lazy(() => import('./update'))
const Signature = React.lazy(() => import('./signature'))
const Line = React.lazy(() => import('./line'))
// const Detail = React.lazy(() => import('./detail'))
const Employee = () => {
//   const { permission_view,permission_edit,permission_add } = SESSION.PERMISSION
  return (
    <Switch>
      {/* {permission_view === '1' ? <Route path={`/news/detail/:code`} render={props => <Detail {...props} {...SESSION} />} /> : null}
      {permission_edit === '1' ?  <Route path={`/news/update/:code`} render={props => <Update {...props} {...SESSION} />} /> : null}
  {permission_add === '1' ? <Route path={`/news/insert`} render={props => <Insert {...props} {...SESSION} />} /> : null }*/ }
      <Route path={`/employee/view`} render={props => <View {...props}  />} /> 
      <Route path={`/employee/insert`} render={props => <Insert {...props}  />} /> 
      <Route path={`/employee/update/:code`} render={props => <Update {...props}  />} /> 
      <Route path={`/employee/signature/:code`} render={props => <Signature {...props}  />} /> 
      <Route path={`/employee/line/:code`} render={props => <Line {...props}  />} /> 
      <Route path={`/`} render={props => <View {...props}  />} />
    </Switch>
  )
}

export default Employee