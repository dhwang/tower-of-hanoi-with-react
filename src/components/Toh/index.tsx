import { ChangeEvent, DragEvent, TouchEvent, useEffect, useRef, useState } from "react"
import "./index.css"
import Table from "../Table"
import Vrod from '../Vrod'
import StatusBar from "../StatusBar"

function range(n: number): number[] {
    const l: number[] = []
    for(let i=1;i<=n;i++){
        l.push(i)
    }
    return l
}

type Move = [number, number]

function hanoiSol(n: number): Move[] {
    const sol: Move[] = []
    const hanoi = (disc: number, src: number, aux: number, dst: number): void => {
        if (disc > 0) {
            hanoi(disc - 1, src, dst, aux)
            sol.push([src, dst])
            hanoi(disc - 1, aux, src, dst)
        }
    }
    hanoi(n, 0, 1, 2)
    return sol
}

type DragOrTouchEvent = DragEvent<HTMLDivElement> | TouchEvent<HTMLDivElement>

function Toh() {
    const [r0, setR0] = useState<number[]>(range(8).reverse())
    const [r1, setR1] = useState<number[]>([])
    const [r2, setR2] = useState<number[]>([])
    const [start, setStart] = useState<number | null>(null)
    const [n, setN] = useState<number>(8)
    const [moves, setMoves] = useState<number>(0)
    const [errMsg, setErrMsg] = useState<string>("")

    const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)
    const gameDivCordsRef = useRef<DOMRect[]>([])

    useEffect(() => {
        const gameDivs = document.querySelectorAll(".game-div")
        gameDivCordsRef.current = []
        for (const div of Array.from(gameDivs)) {
            gameDivCordsRef.current.push(div.getBoundingClientRect())
        }
        return () => {
            if (intervalRef.current !== undefined) clearInterval(intervalRef.current)
        }
    }, [])

    const getNearestElement = (x: number): number | undefined => {
        for (let i = 0; i < 3; i++) {
            const rect = gameDivCordsRef.current[i]
            if (rect.left <= x && x <= rect.right) {
                return i
            }
        }
        return undefined
    }

    const onSelectN = (e: ChangeEvent<HTMLSelectElement>) => {
        const newN = Number(e.target.value)
        setR0(range(newN).reverse())
        setR1([])
        setR2([])
        setN(newN)
        setMoves(0)
        setErrMsg("")
    }

    const reset = () => {
        if (intervalRef.current !== undefined) clearInterval(intervalRef.current)
        setR0(range(n).reverse())
        setR1([])
        setR2([])
        setStart(null)
        setMoves(0)
        setErrMsg("")
    }

    const solve = () => {
        const sol = hanoiSol(n)
        if (intervalRef.current !== undefined) clearInterval(intervalRef.current)
        const rods: number[][] = [range(n).reverse(), [], []]
        setR0(rods[0])
        setR1(rods[1])
        setR2(rods[2])
        setStart(null)
        setMoves(0)
        setErrMsg("")
        const setters = [setR0, setR1, setR2]
        let i = 0
        intervalRef.current = setInterval(() => {
            const [f, l] = sol[i]
            const piece = rods[f][rods[f].length - 1]
            rods[f] = rods[f].slice(0, -1)
            rods[l] = [...rods[l], piece]
            setters[f](rods[f])
            setters[l](rods[l])
            setMoves(prev => prev + 1)
            i += 1
            if (i === sol.length && intervalRef.current !== undefined) {
                clearInterval(intervalRef.current)
            }
        }, 800)
    }

    const onDragStartFunction = (event: DragOrTouchEvent) => {
        if (event.type === "touchstart") {
            const strt = getNearestElement((event as TouchEvent<HTMLDivElement>).changedTouches[0].clientX)
            setStart(strt ?? null)
        } else if (event.type === "dragstart") {
            const strt = getNearestElement((event as DragEvent<HTMLDivElement>).clientX)
            setStart(strt ?? null)
        }
    }

    const onDragEndFunction = (event: DragOrTouchEvent) => {
        let end: number | undefined
        if (event.type === "touchend") {
            end = getNearestElement((event as TouchEvent<HTMLDivElement>).changedTouches[0].clientX)
        } else if (event.type === "dragend") {
            end = getNearestElement((event as DragEvent<HTMLDivElement>).clientX)
        }
        if (start === null || end === undefined || start === end) return
        const rods = [r0, r1, r2]
        const setters = [setR0, setR1, setR2]
        const startList = rods[start]
        const endList = rods[end]
        if (startList.length === 0) return
        const piece = startList[startList.length - 1]
        if (endList.length > 0 && piece > endList[endList.length - 1]) {
            setErrMsg("Not Allowed")
            return
        }
        setters[start](startList.slice(0, -1))
        setters[end]([...endList, piece])
        setMoves(prev => prev + 1)
        setErrMsg("")
    }

    return (<div className="main">
                <h1 className="game-title">Tower of Hanoi</h1>
                <StatusBar onSelectN={onSelectN} n={n} moves={moves} errMsg={errMsg} onReset={reset} onSolve={solve}/>
                <div className="game-area">
                    <Vrod id='1' pieces={r0} onDragStartFunction={onDragStartFunction} onDragEndFunction={onDragEndFunction}/>
                    <Vrod id='2' pieces={r1} onDragStartFunction={onDragStartFunction} onDragEndFunction={onDragEndFunction}/>
                    <Vrod id='3' pieces={r2} onDragStartFunction={onDragStartFunction} onDragEndFunction={onDragEndFunction}/>
                </div>
                <Table/>
            </div>)
}

export default Toh
