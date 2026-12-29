import React from "react";

interface Props {
    name: string;
}

class Student extends React.Component<Props> {

    componentDidMount() {
        console.log("Student component mounted");
    }

    componentDidUpdate() {
        console.log("Student component updated");
    }

    componentWillUnmount() {
        console.log("Student component removed");
    }

    render() {
        return (
            <h2>Student: {this.props.name}</h2>
        );
    }
}

export default Student;