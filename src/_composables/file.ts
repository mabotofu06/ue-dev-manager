import fs from 'fs/promises';
import path from 'path';
import { AssetData } from '../_interfaces/data';
import {FileEntry} from '../_interfaces/electron';

/**
 * ファイルの絶対パスが適切な内容（）か検証する
 * @param filePath 
 * @returns 
 */
export const validationFilePath = (filePath: string): boolean => {
    // ファイルパスが空でないことを確認
    if (!filePath) return false;

    // ファイルパスに使用できない文字が含まれていないか確認
    const invalidChars = ['<', '>', ':', '"', '/', '\\', '|', '?', '*'];
    for (const char of invalidChars) {
        if (filePath.includes(char)) return false;
    }

    return true;
}

export const perseToAbsolutePath = (filePath: string): string => {
    // ファイルパスが空でないことを確認
    if (!filePath) return "";
    // ファイルパスに使用できない文字が含まれていないか確認
    const invalidChars = ['<', '>', ':', '"', '/', '\\', '|', '?', '*'];
    for (const char of invalidChars) {
        if (filePath.includes(char)) return "";
    }
    // ファイルパスが絶対パスであることを確認
    if (!filePath.startsWith('/') && !filePath.match(/^[a-zA-Z]:\\/)) {
        return "";
    }
    return filePath;
}

export const FileEntry2AssetDataList = (entry: FileEntry, files?: AssetData[]): AssetData[] => {
    const assetList: AssetData[] = files || [];

    for (const key in entry) {
        if (key === "files") {
            const files = entry[key] as AssetData[];
            assetList.push(...files);
        } else {
            const subEntry = entry[key] as FileEntry;
            FileEntry2AssetDataList(subEntry, assetList);
        }
    }

    return assetList;
}