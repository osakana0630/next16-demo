'use client';

import { useRef, useState, useMemo } from 'react';
import { useQueryStates } from 'nuqs';
import { debounce } from 'es-toolkit';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Category } from '@/app/_types/category';
import { searchParamsParser } from '../_lib/searchParams';

const sortOptions = [
  { value: 'name', label: '名前 (A→Z)' },
  { value: '-name', label: '名前 (Z→A)' },
  { value: 'price', label: '価格 (安い順)' },
  { value: '-price', label: '価格 (高い順)' },
];

interface SearchProps {
  categories: Category[];
}

export function Search({ categories }: SearchProps) {
  const [{ name, categoryId, _sort, price_gte, price_lte }, setParams] =
    useQueryStates(searchParamsParser);
  const isComposingRef = useRef(false);
  const [inputValue, setInputValue] = useState(name);

  const debouncedSetName = useMemo(
    () =>
      debounce((value: string) => {
        setParams({ name: value, _page: 1 });
      }, 300),
    [setParams],
  );

  const handleReset = () => {
    setInputValue('');
    setParams({
      name: '',
      categoryId: null,
      _sort: 'name',
      price_gte: 0,
      price_lte: 50000,
      _page: 1,
    });
  };

  return (
    <Card>
      <CardContent className="space-y-4">
        {/* 検索 */}
        <div className="space-y-2">
          <Label htmlFor="search">検索</Label>
          <Input
            id="search"
            type="text"
            value={inputValue}
            onChange={(e) => {
              const value = e.target.value;
              setInputValue(value);
              if (!isComposingRef.current) {
                debouncedSetName(value);
              }
            }}
            onCompositionStart={() => {
              isComposingRef.current = true;
            }}
            onCompositionEnd={(e) => {
              isComposingRef.current = false;
              debouncedSetName(e.currentTarget.value);
            }}
            placeholder="商品名で検索..."
          />
        </div>

        {/* カテゴリとソート */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>カテゴリ</Label>
            <Select
              value={categoryId?.toString() ?? '0'}
              onValueChange={(value) =>
                setParams({
                  categoryId: value === '0' ? null : Number(value),
                  _page: 1,
                })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="カテゴリを選択" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">すべて</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>並び替え</Label>
            <Select
              value={_sort}
              onValueChange={(value) => setParams({ _sort: value, _page: 1 })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="並び替え" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* 価格帯 */}
        <div className="space-y-4">
          <Label>
            価格帯: ¥{price_gte.toLocaleString()} - ¥
            {price_lte.toLocaleString()}
          </Label>
          <Slider
            value={[price_gte, price_lte]}
            onValueChange={([newMin, newMax]) => {
              setParams({ price_gte: newMin, price_lte: newMax, _page: 1 });
            }}
            min={0}
            max={50000}
            step={1000}
          />
        </div>

        {/* リセットボタン */}
        <Button variant="outline" onClick={handleReset} className="w-full">
          フィルターをリセット
        </Button>
      </CardContent>
    </Card>
  );
}
