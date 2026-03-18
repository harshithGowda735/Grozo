import jwt from 'jsonwebtoken'

const Auth = async(req,res,next)=>{
    try {
        const token = req.cookies.accessToken||req?.headers?.authorization?.split(" ")[1]
        if(!token){
          return res.status(401).json({
            message : "provide token",
          })
        }
        const decodedToken = jwt.verify(token,process.env.SECRET_KEY_ACCESS_TOKEN)
        if(!decodedToken){
            return res.json({
                message : "Unauthorized",
                error : true,
                success : false
            })
        }
        req.userId = decodedToken.id
        next()
    } catch (error) {
        return res.json({
            message : error.message || error,
            error : true,
            success : false
        })
    }
}
export default Auth