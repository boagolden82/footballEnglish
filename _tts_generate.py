import asyncio
import os
import edge_tts
from pydub import AudioSegment


# 11 句朗读文本与拼音/英文注音优化
scripts = [
    ("01.wav", "一个 R-R，在 i-MAP、R-D-C、i-version 各有一份记录。"),
    ("02.wav", "项目、版本、交付日期，散在各处，口径还不一样。"),
    ("03.wav", "没人把它们拼起来，总有一条被漏掉，指标就这样没达标。"),
    ("04.wav", "按 R-R 编号，把三处拼成一条完整记录。"),
    ("05.wav", "每天自动采集，一次补齐。"),
    ("06.wav", "不用再开三个窗口手工对照。"),
    ("07.wav", "中心看总体，项目看明细，版本看到每一条。"),
    ("08.wav", "按期还是逾期，一眼分得清。"),
    ("09.wav", "按期率低于百分之九十，自动预警。"),
    ("10.wav", "不用等到月底。"),
    ("11.wav", "以前跨三处拼，现在一页看清，一个数说清楚。")
]


# 参数设定：Yunxi (云希) 中性偏冷静口播音色；rate=+5% 控制在 5.0–5.3 字/秒
VOICE = "zh-CN-YunxiNeural"
RATE = "+5%"


async def main():
    print("开始合成语音文件...")
    for filename, text in scripts:
        temp_mp3 = f"temp_{filename}.mp3"

        # 调用微软 Edge-TTS 引擎合成
        communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
        await communicate.save(temp_mp3)

        # 转换为 24kHz 单声道 WAV 文件
        sound = AudioSegment.from_mp3(temp_mp3)
        sound = sound.set_frame_rate(24000).set_channels(1)
        sound.export(filename, format="wav")

        if os.path.exists(temp_mp3):
            os.remove(temp_mp3)
        print(f"✅ 已生成: {filename} (24kHz WAV)")


if __name__ == "__main__":
    asyncio.run(main())
