const Courses = ({courses}) => {
    return (
        <div>
            {courses.map(course => <Course course={course}></Course>)}
        </div>
    )
}

const Course = ({course}) => {
    const total = course.parts.reduce((sum, part) => sum+part.exercises, 0) 
    return (
        <div>
            <h2>{course.name}</h2>
            {course.parts.map(part => <p key={part.id}>{part.name} {part.exercises}</p>)}
            <p><b>total of {total} exercises</b></p>
        </div>
    )
}

export default Courses