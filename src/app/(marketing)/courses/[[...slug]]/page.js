const courses = [
    {
        id: 1,
        name: "JS co ban",
        categories: ['js']
    },
    {
        id: 2,
        name: "Python co ban",
        categories: ['python']
    },
    {
        id: 3,
        name: "React",
        categories: ['js', 'frontend']
    },
    {
        id: 4,
        name: "Next",
        categories: ['js', 'frontend']
    },
    {
        id: 5,
        name: "Express",
        categories: ['js', 'backend']
    },
]

export default async function CoursePage({ params }) {
    const {slug} = await params;
    console.log(slug);

    let filterCourses = courses;
    if (slug) {
        filterCourses = courses.filter((course) => 
            slug.every(catSeg => course.categories.includes(catSeg))
        )
    }


    return (
        <>
            <h1>Course Page</h1>
            <div>
                {
                    (filterCourses.length === 0) ? (
                        <>
                            <p>Khong tim thay khoa hoc</p>
                        </>
                    ) : (
                        <>
                            {filterCourses.map(c => (
                                <div key={c.id}>
                                    <h2>{c.id}</h2>
                                    <p>{c.name}</p>
                                </div>
                            ))}
                        </>
                    )
                }
            </div>
        </>
    )
}