export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const [rows] = await useDb().query(
        `SELECT Username, PinCode, Firstname, Lastname, Nickname, Phone, Email, Line, Facebook
         FROM TBL_User WHERE Username = ?`,
        [String(body?.Username ?? '')]
    )
    return rows
})
