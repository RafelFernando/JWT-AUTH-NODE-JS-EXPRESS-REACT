import Users from "../model/UserModel.js";
import jwt from "jsonwebtoken";

export const RefreshToken = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        console.log('Refresh token from cookie:', refreshToken);  // DEBUG
        
        if (!refreshToken) {
            console.log('No refresh token found in cookies');
            return res.sendStatus(401);
        }
        
        const user = await Users.findAll({
            where: {
                refresh_token: refreshToken
            }
        });
        
        console.log('User found:', user.length > 0);  // DEBUG
        
        // ❌ SALAH: if (user[0]) return res.sendStatus(403);
        // ✅ BENAR: Jika user TIDAK ditemukan dengan refresh token tersebut
        if (!user[0]) {
            console.log('No user found with this refresh token');
            return res.sendStatus(403);
        }
        
        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
            if (err) {
                console.log('Token verification failed:', err.message);
                return res.sendStatus(403);
            }
            
            const userId = user[0].id;
            const name = user[0].name;
            const email = user[0].email;
            
            const accessToken = jwt.sign(
                {userId, name, email}, 
                process.env.ACCESS_TOKEN_SECRET, 
                { expiresIn: '15s' }
            );
            
            console.log('New access token generated for user:', email);
            res.json({ accessToken });
        });
    } catch (error) {
        console.log('RefreshToken error:', error);
        res.sendStatus(500);
    }
}