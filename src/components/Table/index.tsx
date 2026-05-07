import "./index.css"

const stripes = 20

function Table() {
    const stripesArr: number[] = []
    for(let i=0;i<stripes;i++){
        stripesArr.push(i)
    }
    return <div className="table">
        {stripesArr.map((i)=>{
            return <div className="table-stripe" key={i}></div>
        })}
    </div>
}

export default Table
