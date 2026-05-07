import { ChangeEvent } from "react"
import './index.css'

function range(m: number, n: number): number[] {
    const l: number[] = []
    for(let i=m;i<=n;i++){
        l.push(i)
    }
    return l
}

interface StatusBarProps {
    moves: number
    n: number
    onReset: () => void
    onSolve: () => void
    errMsg: string
    onSelectN: (e: ChangeEvent<HTMLSelectElement>) => void
}

function StatusBar({ moves, n, onReset, onSolve, errMsg, onSelectN }: StatusBarProps) {
    return (<div className="status-bar">
        <select className='select-n' onChange={onSelectN} defaultValue={8}>
            {range(3,8).map((i)=>(<option key={i} value={i}>{i}</option>))}
        </select>
        <div className="moves">
            <p>
                Moves:<span className="moves-span">{moves}</span>/<span className="move-total">{2**n-1}</span>
            </p>
        </div>
        <button className="btn-primary" onClick={onReset}>Reset</button>
        <button className="btn-primary" onClick={onSolve}>Solve</button>
        <p className="err-msg">{errMsg}</p>
    </div>)
}

export default StatusBar
