import { Button } from './styles'
import PropTypes from 'prop-types' // npm que valida os props...

export default function DefaultButton({ children, theme, ...props }) { // childrem foi adquirido no console do navegador, como ele tem bastante infos, pegamos somente o restante usando o ...props

    return (
        <Button {...props} theme={theme} >{children}</Button>
    )
}

DefaultButton.propTypes = { // método de validação
    children: PropTypes.node.isRequired, // children herda os métodos, por não ser um objeto, deve ser declarado como node e haver a isRequired.
    theme: PropTypes.string
}