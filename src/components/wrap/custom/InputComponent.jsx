import React from 'react';

export default function InputComponent(
    {
        type,
        name, 
        id, 
        value, 
        checked, 
        onChange,
        placeholder,
        maxLength,
        dataName,
        className,
        ref,
        disabled,
        onBlur
    }
) {
    return (
        <input 
            type={type} 
            name={name}
            id={id}
            value={value}
            checked={checked}
            onChange={onChange}
            placeholder={placeholder}
            maxLength={maxLength}
            data-name={dataName}
            className={className}
            ref={ref}
            disabled={disabled}
            onBlur={onBlur}
        />  
    );
}
