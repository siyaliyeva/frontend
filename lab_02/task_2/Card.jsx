import React from 'react';

const Card = ({ title, children, className = ''}) => {

    const cardClasses = `card ${className}`.trim();

    return (
        <div className = {cardClasses}>
            <h3 className = 'card-title'>{title}</h3>

            <div className = 'card-body'>
                {children}
            </div>
        </div>
    );
};

export default Card;