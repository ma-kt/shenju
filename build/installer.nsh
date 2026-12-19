; ============================================================
; 深聚 安装向导自定义
; 现代欢迎页 + 默认安装到 D 盘（用户仍可在向导中修改）
; ============================================================
!include "nsDialogs.nsh"
!include "WinMessages.nsh"
!include "LogicLib.nsh"

; ---- 默认安装目录：全新安装时默认 D:\深聚，升级时保持原位置 ----
!macro customInit
  ${If} $hasPerMachineInstallation == "0"
  ${AndIf} $hasPerUserInstallation == "0"
    StrCpy $INSTDIR "D:\深聚"
  ${EndIf}
!macroend

; ---- 现代化欢迎页（仅安装器，卸载器不编译） ----
!macro customWelcomePage
  Page custom sjWelcomeCreate
!macroend

!ifndef BUILD_UNINSTALLER
Function sjWelcomeCreate
  nsDialogs::Create 1018
  Pop $R0

  ; 左侧品牌色块（深聚紫）
  ${NSD_CreateBitmap} 0 0 130u 100% ""
  Pop $R1
  SetCtlColors $R1 0xFFFFFF 0x6D28B9

  ; 品牌名
  ${NSD_CreateLabel} 14u 50u 110u 34u "深聚"
  Pop $R1
  CreateFont $R2 "Microsoft YaHei UI" 26 700
  SendMessage $R1 ${WM_SETFONT} $R2 1
  SetCtlColors $R1 0xFFFFFF 0x6D28B9

  ; 品牌标语
  ${NSD_CreateLabel} 14u 92u 110u 50u "高效协同$\r$\n智慧办公"
  Pop $R1
  CreateFont $R3 "Microsoft YaHei UI" 9 400
  SendMessage $R1 ${WM_SETFONT} $R3 1
  SetCtlColors $R1 0xE6D4FF 0x6D28B9

  ; 右侧大标题
  ${NSD_CreateLabel} 150u 30u 280u 28u "欢迎使用 深聚"
  Pop $R1
  CreateFont $R4 "Microsoft YaHei UI" 16 700
  SendMessage $R1 ${WM_SETFONT} $R4 1

  ; 右侧说明文字
  ${NSD_CreateLabel} 150u 68u 290u 130u "感谢您选择 深聚。$\r$\n$\r$\n本向导将把 深聚 桌面端安装到您的电脑。$\r$\n建议关闭其他应用程序，然后点击$\"下一步$\"继续。"
  Pop $R1
  CreateFont $R5 "Microsoft YaHei UI" 9 400
  SendMessage $R1 ${WM_SETFONT} $R5 1

  nsDialogs::Show
FunctionEnd
!endif
