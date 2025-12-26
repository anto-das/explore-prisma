import { prisma } from "./lib/prisma";


async function run(){
    const createUser = await prisma.user.create({
        data:{
            name:"ahir",
            email:'ahir@gmail.com',
            role:'USER'
        }
    });

    console.log("create user ", createUser)

    const createPost = await prisma.posts.create({
        data:{
            title:"full stack",
            content:"i am learning full stack web with next level team",
            authorId:1
        }
    })

    console.log('create post ', createPost);

    const createProfile = await prisma.profile.create({
        data:{
            bio:'hello full stack developer',
            dob:"2023-03-23T00:00:00Z",
            userId: 1
        }
    })

    console.log(createProfile)

    const selectUsers = await prisma.user.findMany({
        // include:{
        //     posts:true,
        //     profile:true
        // }

        select:{
            id:true,
            name:true,
            email:true,
            role:true,
            posts:true,
            profile:true
        }
    });

    console.dir(selectUsers,{depth:Infinity})

    const updateUser = await prisma.user.update({
        where:{
            id:1
        },
        data:{
            name:"anto das",
            role:'USER'
        },
        include:{
            posts:true,
            profile:true
        }
    });
    console.log(updateUser)

    const deleteUser = await prisma.user.delete({
        where:{
            id:2
        }
    })

    console.log(deleteUser)

    const getUserById = await prisma.user.findUnique({
        where:{
            id:2
        }
    })
    console.log(getUserById)

    const upsertUser = await prisma.user.upsert({
        where:{
            email:"ahir@gmail.com"
        },
        update:{
            name:"ahir-das.com"
        },
        create:{
            name:"ahir",
            email:"ahir@gmail.com"
        },

        include:{
            posts:true,
            profile:true
        }
    })

    console.log(upsertUser)
}

run()