import { TouchableOpacity , TouchableOpacityProps} from "react-native";
import { MaterialIcons } from '@expo/vector-icons'

type TButtonIcon = TouchableOpacityProps & {
  name: keyof typeof MaterialIcons.glyphMap
}

export function ButtonIcon({name, ...props}: TButtonIcon) {
  return (
    <TouchableOpacity {...props}>
      <MaterialIcons name={name} size={32}/>
    </TouchableOpacity>
  )
}