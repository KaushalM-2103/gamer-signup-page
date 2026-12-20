import type { buttonType, inputType } from '../type'


export const Input = ({type, className}: inputType  ) => {
    return (
        <input type={type} className={className} />
    )
}

export const Button = ({buttonType, className}: buttonType) => {
        return (
            <button className={className} type={buttonType} >
            {buttonType}
                </button>
        )
}