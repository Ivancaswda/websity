import {NextRequest, NextResponse} from "next/server";
import db from "@/config/db";
import {chatTable, frameTable, projectTable} from "@/config/schema";
import getServerUser from "@/lib/auth-server";
import {and, eq} from "drizzle-orm";
export async function POST(req: NextRequest) {
    const {projectId, frameId, messages, userInput, apiKey} = await req.json()

    const user = await getServerUser()

    const projectResult = await db.insert(projectTable).values({
        projectId: projectId,
        createdBy: user?.email,
        userInput: userInput,
        apiKey: apiKey
    })

    const frameResult = await db.insert(frameTable).values({
        frameId: frameId,
        projectId:projectId
    })

    const chatResult = await db.insert(chatTable).values({
        createdBy: user?.email,
        chatMessages: messages,
        frameId: frameId
    })

    return NextResponse.json({
        projectId, frameId, messages
    })
}
export async function PUT(req: NextRequest) {
    const {apiKey, projectId} = await req.json()

    const user = await getServerUser()

    const projectResult = await db.update(projectTable).set({
        apiKey: apiKey
    }).where(and(eq(projectTable.projectId, projectId), eq(projectTable.createdBy, user?.email)))



    return NextResponse.json({
        success:true
    })
}

export async function DELETE(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url)
        const projectId = searchParams.get("projectId")

        const user = await getServerUser()

        const projectResult = await db.delete(projectTable).where(
            and(eq(projectTable.projectId, projectId),
                eq(projectTable.createdBy, user?.email)))



        return NextResponse.json({
            success:true
        })
    } catch (error) {
        console.log(error)
        return NextResponse.json({error: error}, {status: 500})
    }
}
export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url)


    try {

        const projectId = searchParams.get("projectId")

        if (!projectId) {
            return NextResponse.json({ error: "projectId is required" }, { status: 400 })
        }
        const projectResult = await db
            .select()
            .from(projectTable)
            .where(eq(projectTable.projectId,projectId))




        return NextResponse.json({project: projectResult[0]})
    } catch (error) {
        console.error("DB query failed:", error)
        return NextResponse.json({ error: "Failed to fetch frame" }, { status: 500 })
    }
}
