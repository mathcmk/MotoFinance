export const formatarDataSimples = (data) => {
    if (!data) {
        return
    }

    const dataTratada = data.split('-').reverse().join('/')

    return dataTratada
}