import React, { useState, useMemo } from 'react'

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    // Area
} from "recharts";

import PortfolioData from './PortfolioData';
import Download from '../../../assets/img/icons/download.svg';
import Reset from '../../../assets/img/icons/reset.svg'

/* eslint-disable  */

const Portfolio = () => {
    const [fromDate, setFromDate] = useState("2019-01-01");
    const [toDate, setToDate] = useState("2024-04-24");

    const normalizedPortfolioData = useMemo(() => {
        return PortfolioData.map(item => {
            const [day, month, year] = item.Date.split('-');
            return {
                ...item,
                dateObj: new Date(`${year}-${month}-${day}`),
                NAV: Number(item.NAV)
            };
        });
    }, [PortfolioData]);


    const filteredEquityData = useMemo(() => {
        if (!fromDate || !toDate) return normalizedPortfolioData;

        return normalizedPortfolioData.filter(item =>
            item.dateObj >= fromDate && item.dateObj <= toDate
        );
    }, [normalizedPortfolioData, fromDate, toDate]);

    const trailingReturns = [
        {
            name: "Focused",
            ytd: -1.7,
            d1: 0.1,
            w1: 2.9,
            m1: 7.6,
            m3: 2.2,
            m6: 10.1,
            y1: 43.5,
            y3: 23.9,
            si: 22.5,
            dd: -2.8,
            maxdd: -40.3,
        },
        {
            name: "NIFTY50",
            ytd: 3.1,
            d1: 0.1,
            w1: 1.1,
            m1: 1.4,
            m3: 4.4,
            m6: 16.2,
            y1: 26.2,
            y3: 16.0,
            si: 14.5,
            dd: -1.5,
            maxdd: -38.4,
        }
    ];




    return (
        <div className="page-wrapper">
            {/* <div className="content"> */}

            <div className="table-wrapper">
                <div className='d-flex justify-content-between'>
                    <h2 className="section-title">Trailing Returns</h2>
                    <a href="/" className="card-link">
                        <img
                            src={Download}
                            alt="Navigate"
                            width='22px'
                            className="card-link-icon"
                        />
                    </a>

                </div>

                <table className="returns-table">
                    <thead style={{ background: 'rgb(209 212 220)' }}>
                        <tr>
                            <th>Name</th>
                            <th>YTD</th>
                            <th>1D</th>
                            <th>1W</th>
                            <th>1M</th>
                            <th>3M</th>
                            <th>6M</th>
                            <th>1Y</th>
                            <th>3Y</th>
                            <th>SI</th>
                            <th>DD</th>
                            <th>MAXDD</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trailingReturns.map((row) => (
                            <tr key={row.name}>
                                <td className="name">{row.name}</td>
                                <td>{row.ytd}%</td>
                                <td>{row.d1}%</td>
                                <td>{row.w1}%</td>
                                <td>{row.m1}%</td>
                                <td>{row.m3}%</td>
                                <td>{row.m6}%</td>
                                <td>{row.y1}%</td>
                                <td>{row.y3}%</td>
                                <td>{row.si}%</td>
                                <td>{row.dd}%</td>
                                <td>{row.maxdd}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="note">Note: Returns above 1 year are annualised.</p>
                {/* </div> */}

                {/* Equity Curve */}
                {/* <h2 className="section-title">Equity curve</h2> */}
                <div className="equity-header mt-5">
                    <div>
                        <h2 className="section-title">Equity curve</h2>
                        <p className="equity-note">
                            Live since 2019-01-01 ·{" "}
                            <span
                                className="reset-link"
                                onClick={() => {
                                    setFromDate("2019-01-01");
                                    setToDate("2024-04-24");
                                }}
                            >
                                <a href="/" className="card-link me-1">
                                    <img
                                        src={Reset}
                                        alt="Navigate"
                                        width='18px'
                                        className="card-link-icon"
                                    />
                                </a>

                                Reset
                            </span>
                        </p>
                    </div>

                    <div className="date-filters">
                        <div className="date-field">
                            <label htmlFor="from-date">From date</label>
                            <input
                                type="date"
                                id="from-date"

                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                            />
                        </div>

                        <div className="date-field">
                            <label htmlFor='to-date'>To date</label>
                            <input
                                type="date"
                                id="to-date"
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                            />
                        </div>
                    </div>
                </div>


                {/* <div className="chart-wrapper"> */}
                <ResponsiveContainer width="100%" height={420}>
                    <LineChart data={normalizedPortfolioData}>
                        <CartesianGrid stroke="#f0f0f0" />
                        <XAxis dataKey="Date" />
                        <YAxis />
                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="NAV"
                            stroke="#16a34a"
                            strokeWidth={2}
                            dot={false}
                        />

                        {/* <Line
                                type="monotone"
                                dataKey="nifty"
                                stroke="#2563eb"
                                strokeWidth={2}
                                dot={false}
                            /> */}
                        {/* 
                            <Area
                                type="monotone"
                                dataKey="drawdown"
                                fill="#fecaca"
                                stroke="none"
                                yAxisId={0}
                            /> */}
                    </LineChart>
                </ResponsiveContainer>
            </div>
            {/* </div> */}
        </div>
    )
}

export default Portfolio