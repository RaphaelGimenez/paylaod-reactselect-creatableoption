'use client'

import { RelationshipFieldClientComponent } from 'payload'
import { ReactSelect, useConfig, useField, useLocale, useTranslation } from '@payloadcms/ui'
import React from 'react'

export type Option = {
  label: string
  value: number | string
}

export const TagsInput: RelationshipFieldClientComponent = (props) => {
  const field = useField<string[]>({
    path: props.path,
  })
  const {
    config: {
      routes: { api },
      serverURL,
    },
  } = useConfig()
  const { code: locale } = useLocale()
  const { i18n, t } = useTranslation()

  const [value, setValue] = React.useState<Option[]>([])

  const handleChange = (value: Option[]) => {
    console.log(
      value,
      value.map((v) => v.value),
    )
    setValue(value)
    field.setValue(value.map((v) => v.value))
  }

  const createRelation = async (inputValue: string) => {
    console.log('Create relation:', inputValue)
    const url = `${serverURL}${api}/${props.field.relationTo}?locale=${locale}&fallback-locale=null&depth=0`
    const res = await fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Accept-Language': i18n.language,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: inputValue,
      }),
    })
    handleChange([
      ...value,
      {
        label: inputValue,
        value: (await res.json()).id,
      },
    ])
  }

  return (
    <ReactSelect
      isCreatable
      isMulti
      isSortable
      // We should accept all creatable select props
      onCreateOption={createRelation}
      allowCreateWhileLoading
      createOptionPosition="first"
      formatCreateLabel={() => null}
      isValidNewOption={() => true}
      getNewOptionData={() => null}
      value={value}
    />
  )
}

export default TagsInput
