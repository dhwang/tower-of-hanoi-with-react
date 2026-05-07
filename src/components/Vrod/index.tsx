import { DragEvent, TouchEvent } from "react"
import "./index.css"
import GamePiece from "../GamePiece"

type DragOrTouchHandler = (event: DragEvent<HTMLDivElement> | TouchEvent<HTMLDivElement>) => void

interface VrodProps {
    id: string
    pieces: number[]
    onDragStartFunction: DragOrTouchHandler
    onDragEndFunction: DragOrTouchHandler
}

function Vrod({ id, pieces, onDragStartFunction, onDragEndFunction }: VrodProps) {
    return (<div className="game-div" key={id} id={`game-div${id}`}>
                <div className="vrod"></div>
                <div className="pieces-div">
                    {pieces.map((length)=><GamePiece key={length} length={length} onDragStartFunction={onDragStartFunction} onDragEndFunction={onDragEndFunction}/>)}
                </div>
            </div>)
}

export default Vrod
