import React from 'react';

const InputTable = ({ title, matrix, setMatrix, numResources }) => {
    const handleCellChange = (rowIndex, colIndex, value) => {
        const val = parseInt(value) || 0;
        const newMatrix = [...matrix];
        newMatrix[rowIndex][colIndex] = val;
        setMatrix(newMatrix);
    };

    return (
        <div className="card matrix-card">
            <h3>{title}</h3>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Process</th>
                            {Array.from({ length: numResources }).map((_, i) => (
                                <th key={i}>R{i}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {matrix.map((row, i) => (
                            <tr key={i}>
                                <td><strong>P{i}</strong></td>
                                {row.map((val, j) => (
                                    <td key={j}>
                                        <input 
                                            type="number" 
                                            value={val} 
                                            onChange={(e) => handleCellChange(i, j, e.target.value)}
                                        />
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InputTable;

