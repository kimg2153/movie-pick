type Props = {
    synopsis: string;
};

export default function Synopsis(props: Props) {
    return (
        <div>
            <p className="text-xl font-bold">줄거리</p>
            <p className="text-xs mt-2">{props.synopsis}</p>
        </div>
    );
}
