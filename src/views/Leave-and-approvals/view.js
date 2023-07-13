import React from "react"

export default class view extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      employee: [],
      page: 0,
      rowsPerPage: 10,
      loading: true,
    }
  }
  async componentDidMount() {
    setTimeout(() => {
      this.setState({ loading: false })
    }, 2000)
    // this._fetchData()
  }
  //   _fetchData = (params = { pagination: this.state.pagination }) =>
  //     this.setState({ loading: true }, async () => {
  //       let employee = await employee_model.getEmployeeList()
  //       this.setState({
  //         employee,
  //       })
  //     })
  render() {
    return (
      <>
        {/* {loading && <Authoring />} */}
        <div
          className="site-layout"
          style={{ margin: "3rem", padding: "0 30px" }}
        >
          <div>view</div>
        </div>
      </>
    )
  }
}
