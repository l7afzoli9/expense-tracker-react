import '../../styles/dashboard.css'
import api from '../../api/axios'
import { useEffect, useState } from 'react'

export default function Dashboard() {
    const [cat, setCat] = useState([])
    const [exp, setExp] = useState([])
    const [bdg, setBdg] = useState([])

    useEffect(() => {
        async function load() {
            try {
                let res = await api.get('categories.php')
                setCat(res.data)
                res = await api.get('expenses.php')
                setExp(res.data)
                res = await api.get('budgets.php')
                setBdg(res.data)
            } catch (err) {
                console.error(err)
            }
        }
        load()
    }, [])

    return (
        <>
        </>
    )
}